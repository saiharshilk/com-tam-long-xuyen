"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, Phone, MapPin, Menu, X, ArrowDown } from "lucide-react";
import { Bowl, Rice, Seal } from "./Art";
import { d } from "./data";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
export default function Site({ page }: { page: string }) {
  const [vi, V] = useState(false),
    [open, O] = useState(false),
    [gl, G] = useState(false),
    [dish, D] = useState(-1),
    [part, P] = useState(0),
    [photo, F] = useState(-1),
    [review, R] = useState(0);
  const home = page === "home",
    menu = page === "menu",
    t = (a: string, b: string) => (vi ? b : a);
  useEffect(() => {
    const lang = localStorage.lang === "vi";
    document.documentElement.lang = lang ? "vi" : "en";
    requestAnimationFrame(() => V(lang));
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        O(false);
        F(-1);
      }
    };
    window.addEventListener("keydown", escape);
    const small = () =>
      document.body.classList.toggle("scrolled", scrollY > 60);
    window.addEventListener("scroll", small);
    let clean = () => {};
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (
        home &&
        innerWidth > 760 &&
        document.createElement("canvas").getContext("webgl2")
      )
        requestAnimationFrame(() => G(true));
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ gsap }, { ScrollTrigger }]) => {
          gsap.registerPlugin(ScrollTrigger);
          const ctx = gsap.context(() => {
            if (home)
              gsap.to(".plate", {
                rotation: 19,
                scrollTrigger: {
                  trigger: ".hero",
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              });
            document.querySelectorAll("section h2").forEach((el) =>
              gsap.from(el, {
                y: 30,
                duration: 0.7,
                scrollTrigger: { trigger: el },
              }),
            );
          });
          clean = () => ctx.revert();
        },
      );
    }
    return () => {
      clean();
      window.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", small);
    };
  }, [home]);
  const lang = (
    <button
      className="lang"
      onClick={() => {
        V(!vi);
        document.documentElement.lang = localStorage.lang = vi ? "en" : "vi";
      }}
    >
      <b className={!vi ? "active" : ""}>EN</b> /{" "}
      <b className={vi ? "active" : ""}>VI</b>
    </button>
  );
  const dir = (
    <a
      className="btn"
      href={"https://www.google.com/maps/dir/?api=1&destination=" + d.coords}
    >
      {t("Get Directions", "Chỉ đường")} <ArrowUpRight />
    </a>
  );
  const call = (
    <a href={d.tel}>
      <Phone size={17} />
      {t("Call Us", "Gọi ngay")}
    </a>
  );
  const links = (
    <>
      <a href={base + "/menu" + (base ? "/" : "")}>{t("Menu", "Thực đơn")}</a>
      <a href={base + "/#food"}>{t("Our Food", "Món ăn")}</a>
      <a href={base + "/visit" + (base ? "/" : "")}>
        {t("Visit Us", "Địa chỉ")}
      </a>
    </>
  );
  const logo = (
    <a className="logo" href={base + "/"}>
      <Bowl />
      <span>
        Cơm Tấm<i>Long Xuyên</i>
      </span>
    </a>
  );
  const explore = (
    <a className="btn" href={base + "/menu" + (base ? "/" : "")}>
      {t("Explore Our Menu", "Xem thực đơn")} <ArrowUpRight />
    </a>
  );
  const parts = [
    [
      "Cơm tấm",
      t(
        "Small, tender grains catch every drop of scallion oil.",
        "Hạt tấm nhỏ mềm, thấm từng giọt mỡ hành.",
      ),
      "69% 32%",
    ],
    [
      "Sườn nướng",
      t(
        "Caramelized edges give way to a juicy bite of pork.",
        "Sườn xém cạnh, bên trong mềm mọng.",
      ),
      "33% 69%",
    ],
    [
      "Đồ chua",
      t(
        "Bright, crunchy pickles cut through the richness.",
        "Đồ chua giòn, giúp cân bằng vị béo.",
      ),
      "23% 30%",
    ],
  ];
  return (
    <>
      <header>
        {logo}
        <nav>{links}</nav>
        <aside>
          {lang}
          {call}
          {dir}
          <button
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => O(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </aside>
      </header>
      {open && (
        <div className="overlay" onClick={() => O(false)}>
          <Bowl />
          {links}
          {call}
          {dir}
        </div>
      )}
      <main>
        {home && (
          <>
            <div className="hero">
              <Rice />
              <div className="intro">
                <small>
                  ẨM THỰC MIỀN NAM <em>✦</em> MILPITAS, CALIFORNIA
                </small>
                <h1>
                  Cơm Tấm<i>Long Xuyên</i>
                </h1>
                <h3>
                  {t(
                    "A little taste of Southern Vietnam.",
                    "Một chút hương vị miền Nam.",
                  )}
                </h3>
                <p>
                  {t(
                    "Broken rice, smoky grilled pork, and comforting bowls of noodles in the heart of Milpitas.",
                    "Cơm tấm, sườn nướng thơm lừng và những tô phở nóng hổi giữa lòng Milpitas.",
                  )}
                </p>
                <div className="actions">
                  {explore}
                  <a
                    className="outlineBtn"
                    href={
                      "https://www.google.com/maps/dir/?api=1&destination=" +
                      d.coords
                    }
                  >
                    <MapPin />
                    {t("Get Directions", "Chỉ đường")}
                  </a>
                </div>
                <div className="rating">
                  <a href={d.maps}>
                    {d.rating} <strong>★</strong>{" "}
                    {t("on Google", "trên Google")}
                  </a>{" "}
                  | {d.count} {t("reviews", "đánh giá")} | {d.range}{" "}
                  {t("per person", "mỗi người")}
                </div>
              </div>
              <div className="stage">
                <Rice />
                <img
                  fetchPriority="high"
                  className="plate"
                  src={base + "/plate.webp"}
                  alt={d.items[0][0]}
                />
                {gl && <Scene />}
                <Seal />
                <label>
                  Cơm tấm sườn nướng
                  <svg
                    viewBox="0 0 90 50"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M87 39 Q26 56 6 5L5 24M6 5L24 15" />
                  </svg>
                </label>
              </div>
              <a className="scroll" href="#food">
                <ArrowDown size={17} />
                Khám phá — Explore
              </a>
            </div>
            <div className="strip">
              <div>
                {Array(7)
                  .fill(
                    "Cơm Tấm    ✦    Sườn Nướng    ✦    Phở    ✦    Hủ Tiếu    ✦    Bánh Khọt    ✦    ",
                  )
                  .join("")}
              </div>
            </div>
            <section id="food" className="split">
              <div className="zoom">
                <img
                  src={base + "/plate.webp"}
                  alt={parts[part][0]}
                  style={{
                    transformOrigin: parts[part][2],
                    transform: "scale(1.65)",
                  }}
                />
              </div>
              <div>
                <small>01 / MÓN ĐẶC TRƯNG</small>
                <h2>
                  {t("The beauty of broken rice.", "Nét đẹp của cơm tấm.")}
                </h2>
                {parts.map(([name, copy], i) => (
                  <button
                    className="row"
                    key={name}
                    onClick={() => P(i)}
                    aria-expanded={part === i}
                  >
                    0{i + 1}　{name} {part === i ? "−" : "+"}
                    {part === i && <p>{copy}</p>}
                  </button>
                ))}
              </div>
            </section>
          </>
        )}
        {(menu || home) && (
          <section className="list">
            <small>{home ? "02 / " : ""}THỰC ĐƠN</small>
            <h2>
              {t(menu ? "Menu highlights" : "On the table.", "Món nổi bật")}
            </h2>
            {menu && (
              <div className="tabs">
                {[t("All", "Tất cả"), ...d.items.map((x) => x[2])].map(
                  (x, i) => (
                    <button
                      className={dish === i - 1 ? "active" : ""}
                      key={i}
                      onClick={() => D(i - 1)}
                    >
                      {x}
                    </button>
                  ),
                )}
              </div>
            )}
            <div className="gridFood">
              {d.items.map(
                ([name, en], i) =>
                  (dish < 0 || dish === i) && (
                    <button key={name} onClick={() => F(i)}>
                      <img
                        loading="lazy"
                        src={base + "/" + i + ".webp"}
                        alt={name}
                      />
                      <small>
                        0{i + 1} / {d.items[i][2]}
                      </small>
                      <h3>{name}</h3>
                      {!vi && en}
                    </button>
                  ),
              )}
            </div>
            <p>
              {t(
                "Illustrative images. Selection and prices may change. Please call for the latest menu and daily specials.",
                "Hình ảnh minh họa. Món và giá có thể thay đổi. Vui lòng gọi để biết thực đơn và món đặc biệt hôm nay.",
              )}
            </p>
            {menu ? (
              <div className="actions">
                {call}
                {d.order && (
                  <a className="btn" href={d.order}>
                    {t("Order online", "Đặt món")} ↗
                  </a>
                )}
              </div>
            ) : (
              explore
            )}
          </section>
        )}
        {home && (
          <>
            <section className="split about">
              <div>
                <small>03 / HƯƠNG VỊ MIỀN NAM</small>
                <h2>
                  {t(
                    "From Long Xuyên to Milpitas.",
                    "Từ Long Xuyên đến Milpitas.",
                  )}
                </h2>
                <p>
                  {t(
                    "Long Xuyên sits on the Hậu River in the Mekong Delta. Our name brings that corner of southern Vietnam to Milpitas. Start with a plate of broken rice, share a round of crisp bánh khọt, or settle in over a steaming bowl of hủ tiếu.",
                    "Long Xuyên nằm bên dòng sông Hậu. Giữa lòng Milpitas, mời bạn thưởng thức hương vị miền Nam qua đĩa cơm tấm, bánh khọt giòn hay tô hủ tiếu nóng hổi.",
                  )}
                </p>
                <svg
                  viewBox="0 0 320 70"
                  width="260"
                  stroke="currentColor"
                  fill="none"
                >
                  <path d="M12 41Q120 58 260 33L233 53H51ZM89 47L110 20H176L203 44M104 44L119 25H170L186 43M141 26V43M206 40L240 5M0 57H160M171 57H299M66 64H217" />
                </svg>
              </div>
              <button onClick={() => F(0)}>
                <img loading="lazy" src={base + "/0.webp"} alt="Sườn nướng" />
                <Seal />
              </button>
            </section>
            <section className="split red">
              <div>
                <small>04 / KHÁCH HÀNG</small>
                <h2>{t("Around the table.", "Chuyện bàn ăn.")}</h2>
                <h3>
                  {d.rating}{" "}
                  <span
                    style={{
                      clipPath: "inset(0 " + (100 - d.rating * 20) + "% 0 0)",
                    }}
                  >
                    ★★★★★
                  </span>{" "}
                  · {d.count} {t("Google reviews", "đánh giá Google")}
                </h3>
                <a href={d.maps}>
                  {t("Read all Google reviews", "Xem đánh giá Google")} ↗
                </a>
              </div>
              <div>
                <blockquote lang="en">“{d.reviews[review][1]}”</blockquote>
                {d.reviews[review][0]} {review !== 2 && "★★★★★"}
                <div className="actions">
                  {d.reviews.map(([x], i) => (
                    <button
                      key={x}
                      aria-pressed={review === i}
                      onClick={() => R(i)}
                    >
                      0{i + 1}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
        {!menu && (
          <section className="split visit">
            <div>
              <small>05 / MILPITAS, CA</small>
              <h2>{t("Visit us.", "Ghé quán.")}</h2>
              <h3>{d.address}</h3>
              <a href={d.tel}>{d.phone}</a>
              <p>
                {t("Daily", "Hằng ngày")} · {d.hours}
                <br />
                {t(
                  "Call to confirm holiday hours.",
                  "Vui lòng gọi để xác nhận giờ ngày lễ.",
                )}
              </p>
              <p>
                {t(
                  "Dine-in · Takeout · No-contact delivery",
                  "Tại quán · Mang đi · Giao hàng không tiếp xúc",
                )}
              </p>
              <div className="actions">
                {dir}
                {call}
                {d.order && <a href={d.order}>{t("Order", "Đặt món")}</a>}
              </div>
            </div>
            <iframe
              loading="lazy"
              title={d.address}
              src={
                "https://maps.google.com/maps?q=" +
                d.coords +
                "&z=16&output=embed"
              }
            />
          </section>
        )}
      </main>
      <footer>
        {logo}
        {links}
        {call}
        {lang}
      </footer>
      {photo >= 0 && (
        <dialog
          ref={(el) => {
            if (el && !el.open) el.showModal();
          }}
          onClose={() => F(-1)}
          onClick={() => F(-1)}
        >
          <button aria-label="Close">
            <X />
          </button>
          <img src={base + "/" + photo + ".webp"} alt={d.items[photo][0]} />
          <h3>{d.items[photo][0]}</h3>
        </dialog>
      )}
    </>
  );
}
