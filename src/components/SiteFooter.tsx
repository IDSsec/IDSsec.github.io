import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="lg-wrap pb-6 pt-24">
      <div className="lg lg-still grid gap-6 rounded-[28px] px-9 py-8 text-[12px] leading-[1.7] text-muted sm:grid-cols-3">
        <div>
          <p className="text-[17px] font-semibold text-ink">IDSec Security Group</p>
          <p>
            Institute of Data Science
            <br />
            National University of Singapore
            <br />
            Innovation 4.0, 3 Research Link, Singapore 117602
          </p>
        </div>
        <div>
          <p className="font-semibold text-ink">Explore</p>
          <ul>
            <li><Link href="/projects" className="hover:underline">Projects</Link></li>
            <li><Link href="/publications" className="hover:underline">Publications</Link></li>
            <li><Link href="/people" className="hover:underline">People</Link></li>
            <li><Link href="/join" className="hover:underline">Join Us</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-ink">Connect</p>
          <ul>
            <li><a href="mailto:ids@nus.edu.sg" className="hover:underline">ids@nus.edu.sg</a></li>
            <li><a href="https://ids.nus.edu.sg" target="_blank" rel="noreferrer" className="hover:underline">NUS Institute of Data Science</a></li>
          </ul>
          <p className="mt-3">Copyright © 2026 IDSec, National University of Singapore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
