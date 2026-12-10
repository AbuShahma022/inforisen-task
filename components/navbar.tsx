
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Lock, Menu, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Service", href: "#services" },
  { name: "API", href: "#api" },
  { name: "About Us", href: "#about" },
  { name: "Contact Us", href: "#contact" },
  { name: "Blog", href: "#blog" },
];

export default function Navbar() {
  return (
    <header className="relative w-full border-t border-[#FE751F] bg-black text-white">
      <nav className="mx-auto flex h-[90px] max-w-[1440px] items-center justify-between px-6 lg:px-12">

        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 text-[28px] font-extrabold tracking-tight text-white"
        >
          inforisen
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[14px] font-medium text-white transition-colors duration-200 hover:text-[#FE751F]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <Button
            variant="ghost"
            className="h-8 bg-transparent px-0 text-[14px] font-semibold text-[#F7F2F2] shadow-none hover:bg-transparent hover:text-[#F7F2F2]"
          >
            <Lock className="mr-1 size-4" />
            Sign Up
          </Button>

          {/* Custom Toggle */}
          <button
            type="button"
            aria-label="Toggle theme"
            className="relative h-[32px] w-[62px] shrink-0 rounded-full bg-contain bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/images/svg/minimal-30-inswall.svg')",
            }}
          >
            <Image
              src="/images/svg/Fill.svg"
              alt=""
              width={25}
              height={25}
              className="absolute right-[4px] top-1/2 -translate-y-1/2"
            />
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="size-10 text-white hover:bg-white/10 hover:text-[#FE751F]"
              >
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[300px] border-l border-white/10 bg-[#080808] p-0 text-white sm:w-[360px]"
            >
              <SheetHeader className="border-b border-white/10 px-6 py-6 text-left">
                <SheetTitle className="text-2xl font-extrabold tracking-tight text-white">
                  inforisen
                </SheetTitle>
                <p className="text-sm text-white/50">
                  Explore our digital solutions.
                </p>
              </SheetHeader>

              {/* Navigation Links */}
              <div className="flex flex-col px-6 py-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-[#FE751F]">
                  Menu
                </p>

                <div className="flex flex-col">
                  {navLinks.map((link, index) => (
                    <SheetClose asChild key={link.name}>
                      <Link
                        href={link.href}
                        className="group flex items-center justify-between border-b border-white/10 py-4 text-[15px] font-medium text-white/80 transition-colors hover:text-[#FE751F]"
                      >
                        <span>
                          <span className="mr-3 text-xs text-white/30">
                            0{index + 1}
                          </span>
                          {link.name}
                        </span>

                        <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </SheetClose>
                  ))}
                </div>

                {/* Mobile Actions */}
                <div className="mt-8 flex flex-col gap-6">
                  <SheetClose asChild>
                    <Button
                      variant="ghost"
                      className="h-11 justify-center gap-2 rounded-full bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] text-sm font-semibold text-white hover:opacity-90 hover:bg-gradient-to-b"
                    >
                      <Lock className="size-4" />
                      Sign Up
                    </Button>
                  </SheetClose>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/60">
                      Appearance
                    </span>

                    <button
                      type="button"
                      aria-label="Toggle theme"
                      className="relative h-8 w-[62px] rounded-full bg-contain bg-center bg-no-repeat"
                      style={{
                        backgroundImage:
                          "url('/images/svg/minimal-30-inswall.svg')",
                      }}
                    >
                      <Image
                        src="/images/svg/Fill.svg"
                        alt=""
                        width={25}
                        height={25}
                        className="absolute right-1 top-1/2 -translate-y-1/2"
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Text */}
              <div className="absolute bottom-0 left-0 w-full border-t border-white/10 px-6 py-5">
                <p className="text-xs text-white/40">
                  © {new Date().getFullYear()} Inforisen. All rights reserved.
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
