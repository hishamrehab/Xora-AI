import clsx from "clsx"
import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Link as LinkScroll } from "react-scroll"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { pathname } = useLocation();

  const isHomePage = pathname === "/";
  const isRouteActive = (to) => {
    if (!to) return false
    if (to === "/") return pathname === "/"
    return pathname === to || pathname.startsWith(`${to}/`)
  }

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 32)
    }
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, []);

  const NavLink = ({ title, to, isScroll }) => {
    const baseNavClass =
      "base-bold uppercase transition-all duration-300 cursor-pointer max-lg:my-4 max-lg:h5 px-3 py-2 rounded-xl border border-transparent"

    // If it's a scroll link but we're not on the home page, redirect to home page with that hash
    if (isScroll && !isHomePage) {
      return (
        <Link
          onClick={() => setIsOpen(false)}
          to={`/#${to || title}`}
          className={`${baseNavClass} text-p4 hover:text-p1`}
        >
          {title}
        </Link>
      )
    }

    return isScroll ? (
      <LinkScroll
        onClick={() => setIsOpen(false)}
        to={to || title}
        offset={-100}
        spy
        smooth
        activeClass="nav-active"
        className={`${baseNavClass} text-p4 hover:text-p1`}
      >
        {title}
      </LinkScroll>
    ) : (
      <Link
        onClick={() => setIsOpen(false)}
        to={to}
        className={clsx(
          `${baseNavClass} text-p4 hover:text-p1`,
          isRouteActive(to) &&
            "text-p1 bg-p1/10 border-p1/40 shadow-[0_0_14px_rgba(46,242,255,0.2)]",
        )}
      >
        {title}
      </Link>
    )
  }


  return (
    <header
      className={clsx("fixed top-0 left-0 z-50 w-full py-10 transition-all duration-500 max-lg:py-4 ", hasScrolled && "py-2 bg-black-100 backdrop:blur-[80px]")}

    >
      <div className="container flex h-20 items-center max-lg:h-14">
        <Link to="/" className="lg:hidden flex-1 cursor-pointer z-2">
          <img src="/images/logo.svg" width={165} height={78} alt="logo" style={{ width: 165, height: "auto" }} />
        </Link>

        <div
          className={clsx(
            "w-full max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:w-full max-lg:bg-s2 max-lg:opacity-0",
            isOpen ? "max-lg:opacity-100" : "max-lg:pointer-events-none",
          )}
        >
          <div className="max-lg:relative max-lg:flex max-lg:flex-col max-lg:min-h-screen max-lg:p-6 max-lg:overflow-hidden sidebar-before max-md:px-4">
            <nav className="max-lg:relative max-lg:z-2 max-lg:my-auto">
              <ul className="flex items-center max-lg:block">
                <li className="flex flex-1 items-center justify-end gap-4 max-lg:flex-col max-lg:items-start max-lg:gap-0">
                  <NavLink title="about" to="/about" />
                  <div className="dot" />
                  <NavLink title="features" to="/features" />
                  <div className="dot" />
                  <NavLink title="pricing" to="/pricing" />
                  <div className="dot" />
                  <NavLink title="security" to="/security" />
                </li>

                <li className="relative flex flex-none items-center justify-center px-6 max-lg:hidden">
                  <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                    className={clsx(
                      "max-lg:hidden transition-transform duration-500 cursor-pointer",
                    )}
                  >
                    <img
                      src="/images/logo.svg"
                      width={250}
                      height={95}
                      alt="logo"
                      className="drop-shadow-[0_0_12px_rgba(46,242,255,0.25)] shrink-0 max-w-none"
                      style={{ width: 250, height: "auto" }}
                    />
                  </Link>
                </li>

                <li className="flex flex-1 items-center justify-start gap-4 max-lg:flex-col max-lg:items-start max-lg:gap-0">
                  <NavLink title="solutions" to="/solutions" />
                  <div className="dot" />
                  <NavLink title="resources" to="/resources" />
                  <div className="dot" />
                  <NavLink title="enterprise" to="/enterprise" />
                  <div className="dot" />
                  <NavLink title="contact" to="/contact" />
                </li>
              </ul>
            </nav>

            <div className="lg:hidden block absolute top-1/2 left-0 w-[960px] h-[380px] translate-x-[-290px] -translate-y-1/2 rotate-90">
              <img
                src="/images/bg-outlines.svg"
                width={960}
                height={380}
                alt="outline"
                className="relative z-2"
              />
              <img
                src="/images/bg-outlines-fill.png"
                width={960}
                height={380}
                alt="outline"
                className="absolute inset-0 mix-blend-soft-light opacity-5"
              />
            </div>
          </div>
        </div>

        <button
          className="lg:hidden z-2 size-10 border-2 border-s4/25 rounded-full flex justify-center items-center"
          onClick={() => setIsOpen((prevState) => !prevState)}
        >
          <img
            src={`/images/${isOpen ? "close" : "magic"}.svg`}
            alt="magic"
            className="size-1/2 object-contain"
          />
        </button>
      </div>
    </header>
  )
}

export default Header
