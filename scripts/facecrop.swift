import Foundation
import Vision
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

// Usage: facecrop measure <img>            -> prints face box ratios
//        facecrop crop <in> <out> <faceFrac> <centerYFrac> <size>
let args = CommandLine.arguments
func load(_ p: String) -> CGImage {
    let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: p) as CFURL, nil)!
    return CGImageSourceCreateImageAtIndex(src, 0, [kCGImageSourceShouldCache: false] as CFDictionary)!
}
func face(_ img: CGImage) -> CGRect? {
    let req = VNDetectFaceRectanglesRequest()
    let h = VNImageRequestHandler(cgImage: img, options: [:])
    try? h.perform([req])
    guard let faces = req.results, !faces.isEmpty else { return nil }
    let f = faces.max(by: { $0.boundingBox.width < $1.boundingBox.width })!.boundingBox
    let W = CGFloat(img.width), H = CGFloat(img.height)
    // Vision bbox is normalized with origin bottom-left; convert to top-left pixel coords
    return CGRect(x: f.minX * W, y: (1 - f.maxY) * H, width: f.width * W, height: f.height * H)
}
func bg(_ img: CGImage) -> (CGFloat, CGFloat, CGFloat) {
    // average colour of the four corners (8x8 patches)
    let w = img.width, h = img.height
    let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    ctx.draw(img, in: CGRect(x: 0, y: 0, width: w, height: h))
    let d = ctx.data!.assumingMemoryBound(to: UInt8.self)
    var r = 0, g = 0, b = 0, n = 0
    for (cx, cy) in [(0, 0), (w - 8, 0), (0, h - 8), (w - 8, h - 8)] {
        for y in cy..<(cy + 8) { for x in cx..<(cx + 8) {
            let i = (y * w + x) * 4; r += Int(d[i]); g += Int(d[i + 1]); b += Int(d[i + 2]); n += 1
        } }
    }
    return (CGFloat(r) / CGFloat(n) / 255, CGFloat(g) / CGFloat(n) / 255, CGFloat(b) / CGFloat(n) / 255)
}

let img = load(args[2])
guard let f = face(img) else { print("NOFACE"); exit(2) }
let W = CGFloat(img.width), H = CGFloat(img.height)
if args[1] == "measure" {
    print(String(format: "size=%dx%d faceH/H=%.3f faceCenterX/W=%.3f faceCenterY/H=%.3f", img.width, img.height, f.height / H, f.midX / W, f.midY / H))
    exit(0)
}
let out = args[3]
let faceFrac = CGFloat(Double(args[4])!)     // face height as a fraction of the square side
let centerYFrac = CGFloat(Double(args[5])!)  // where the face centre sits vertically (0 = top)
let size = Int(args[6])!
let side = f.height / faceFrac
let cropX = f.midX - side / 2
let cropY = f.midY - side * centerYFrac
let (r, g, b) = bg(img)
let ctx = CGContext(data: nil, width: size, height: size, bitsPerComponent: 8, bytesPerRow: size * 4, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
ctx.setFillColor(red: r, green: g, blue: b, alpha: 1)
ctx.fill(CGRect(x: 0, y: 0, width: size, height: size))
ctx.interpolationQuality = .high
let scale = CGFloat(size) / side
// CoreGraphics origin is bottom-left: image's top-left pixel (0,0) maps to y = size - ...
let drawX = -cropX * scale
let drawYTop = -cropY * scale                     // top-left based
let drawRect = CGRect(x: drawX, y: CGFloat(size) - drawYTop - H * scale, width: W * scale, height: H * scale)
// Clamp-to-edge padding: stretch the outermost rows/columns into any uncovered area.
let L = drawRect.minX, R = drawRect.maxX, B = drawRect.minY, T = drawRect.maxY, Sz = CGFloat(size)
func strip(_ x: Int, _ y: Int, _ w: Int, _ h: Int) -> CGImage { img.cropping(to: CGRect(x: x, y: y, width: w, height: h))! }
let iw = img.width, ih = img.height
if L > 0 { ctx.draw(strip(0, 0, 1, ih), in: CGRect(x: 0, y: B, width: L, height: T - B)) }
if R < Sz { ctx.draw(strip(iw - 1, 0, 1, ih), in: CGRect(x: R, y: B, width: Sz - R, height: T - B)) }
if T < Sz { ctx.draw(strip(0, 0, iw, 1), in: CGRect(x: L, y: T, width: R - L, height: Sz - T)) }   // image row 0 = top
if B > 0 { ctx.draw(strip(0, ih - 1, iw, 1), in: CGRect(x: L, y: 0, width: R - L, height: B)) }
if L > 0 && T < Sz { ctx.draw(strip(0, 0, 1, 1), in: CGRect(x: 0, y: T, width: L, height: Sz - T)) }
if R < Sz && T < Sz { ctx.draw(strip(iw - 1, 0, 1, 1), in: CGRect(x: R, y: T, width: Sz - R, height: Sz - T)) }
if L > 0 && B > 0 { ctx.draw(strip(0, ih - 1, 1, 1), in: CGRect(x: 0, y: 0, width: L, height: B)) }
if R < Sz && B > 0 { ctx.draw(strip(iw - 1, ih - 1, 1, 1), in: CGRect(x: R, y: 0, width: Sz - R, height: B)) }
ctx.draw(img, in: drawRect)
let result = ctx.makeImage()!
let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: out) as CFURL, UTType.jpeg.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, result, [kCGImageDestinationLossyCompressionQuality: 0.88] as CFDictionary)
CGImageDestinationFinalize(dest)
print(String(format: "ok side=%.0f crop=(%.0f,%.0f) pad=%@", side, cropX, cropY, (cropX < 0 || cropY < 0 || cropX + side > W || cropY + side > H) ? "yes" : "no"))
