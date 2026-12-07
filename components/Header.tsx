"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { NavItem, SiteSettings } from "@/lib/content";
import { Chevron, CloseIcon, MenuIcon, PhoneIcon } from "./icons";
import { NavPanel } from "./NavPanel";

type Props = { navigation: NavItem[]; settings: SiteSettings };

export function Header({ navigation, settings }: Props) {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSection, setDrawerSection] = useState<number | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const lastPointer = useRef("");

  // header shading once the page scrolls
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes whatever is open; a click outside the menu closes its panel
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen((i) => {
        if (i !== null) buttons.current[i]?.focus();
        return null;
      });
      setDrawerOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".mnav-item")) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // no page scroll behind the open drawer
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
  }, [drawerOpen]);

  return (
    <>
      <header className={`header${stuck ? " is-stuck" : ""}`} id="header">
        <div className="header-in">
          <Link className="logo" href="/" aria-label={`${settings.name}, home`}>
            <Image src="/assets/brand/logo-omd-white.svg" alt={settings.name} width={180} height={38} priority unoptimized />
          </Link>

          <nav className="mnav" aria-label="Main">
            <ul className="mnav-list">
              {navigation.map((item, i) => (
                <li
                  key={item.label}
                  className={`mnav-item${item.panel === "wide" ? " mnav-wide" : ""}${open === i ? " is-open" : ""}`}
                  // hover opens a panel on a mouse; touch and keyboard use the button
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    clearTimeout(closeTimer.current);
                    setOpen(i);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== "mouse") return;
                    closeTimer.current = setTimeout(() => setOpen((o) => (o === i ? null : o)), 180);
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen((o) => (o === i ? null : o));
                  }}
                >
                  <button
                    ref={(el) => {
                      buttons.current[i] = el;
                    }}
                    className="mnav-top"
                    aria-expanded={open === i}
                    aria-controls={`mp-${i}`}
                    onPointerDown={(e) => {
                      lastPointer.current = e.pointerType;
                    }}
                    // hover has already opened the panel on a mouse, so a click
                    // keeps it open; touch and keyboard toggle it
                    onClick={() => {
                      const mouse = lastPointer.current === "mouse";
                      lastPointer.current = "";
                      setOpen((o) => (mouse ? i : o === i ? null : i));
                    }}
                  >
                    {item.label}
                    <Chevron />
                  </button>
                  <div className={`mpanel mpanel-${item.panel}`} id={`mp-${i}`}>
                    <NavPanel item={item} />
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-cta">
            <a className="phone" href={`tel:${settings.phone.tel}`}>
              <PhoneIcon />
              <span>{settings.phone.display}</span>
            </a>
            <Link className="btn btn-green" href={settings.primaryCta.href} prefetch={false}>
              {settings.primaryCta.label}
            </Link>
            <a className="icon-btn" href={`tel:${settings.phone.tel}`} aria-label={`Call ${settings.phone.display}`}>
              <PhoneIcon />
            </a>
            <button
              className="icon-btn menu-btn"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              aria-expanded={drawerOpen}
              aria-controls="drawer"
              onClick={() => setDrawerOpen((o) => !o)}
            >
              <MenuIcon className="ic-menu" />
              <CloseIcon className="ic-close" />
            </button>
          </div>
        </div>
      </header>

      {/* phones and tablets: the same menu as accordions */}
      <div
        className={`drawer${drawerOpen ? " is-open" : ""}`}
        id="drawer"
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setDrawerOpen(false);
        }}
      >
        <div className="drawer-menu">
          {navigation.map((item, i) => (
            <div className="dsec" key={item.label}>
              <button
                type="button"
                aria-expanded={drawerSection === i}
                aria-controls={`dsec-${i}`}
                onClick={() => setDrawerSection((s) => (s === i ? null : i))}
              >
                {item.label}
                <Chevron />
              </button>
              <div className="dsec-body" id={`dsec-${i}`}>
                <NavPanel item={item} />
              </div>
            </div>
          ))}
        </div>
        <a className="phone" href={`tel:${settings.phone.tel}`}>
          {settings.phone.display}
        </a>
        <Link className="btn btn-green" href={settings.primaryCta.href} prefetch={false}>
          {settings.primaryCta.label}
        </Link>
      </div>
    </>
  );
}
