class ScottFooter extends HTMLElement {
  connectedCallback() {
    const customDesc =
      this.getAttribute("description") ||
      "Modern analytics, scalable data platforms, and custom web development.";

    this.innerHTML = `
      <footer class="wrapper style1 align-center">

        <div class="inner"
          style="
            max-width:min(1600px, 100%);
            margin:0 auto;
            padding:2rem 1rem;
            border-top: 1px solid rgba(160, 160, 160, .2);
          ">

          <div
            class="footer-columns">

            <!-- BRAND -->

            <div style="flex:2;min-width:260px;padding-right:3rem;">
              <div class="logo-wrapper" style="margin-bottom:.75rem;">
                <a href="/" style="border-bottom:none;">
                  <span class="h3" style="display:inline-flex;align-items:center;">
                    <img
                      src="/images/scottlabz-clear.webp?v=d34943c620"
                      srcset="/images/scottlabz-clear-32w.webp?v=8d5d3e1b4b 32w, /images/scottlabz-clear-64w.webp?v=7b37132bec 64w, /images/scottlabz-clear-96w.webp?v=1b0fa7e3f5 96w, /images/scottlabz-clear.webp?v=d34943c620 130w"
                      sizes="3.1vh"
                      width="130"
                      height="170"
                      alt="S"
                      class="logo"
                      loading="lazy"
                      style="display:block;max-height: 4vh;margin-right: 2px;">
                    <span style="font-size: x-large;">cott Labz</span>
                  </span>
                </a>
              </div>
              <p class="ftrmsg">
                ${customDesc}
              </p>

              <ul class="icons" style="
                display:flex;
                align-items:center;
                justify-content:flex-start;
                flex-wrap:wrap;
                gap:1.75rem;
                list-style:none;
                padding:0;
                margin:0;
              ">

                <li style="display:flex;align-items:center;">

                    <a href="https://www.bbb.org/us/il/peoria/profile/data-analytics/scott-labz-llc-0724-1000039342#sealclick"
                    id="bbblink"
                    class="ruhzbum"
                    target="_blank"
                    rel="nofollow noopener"
                    style="border-bottom:none;"
                  >
                    <img
                      src="https://seal-heartofillinois.bbb.org/logo/ruhzbum/bbb-1000039342.png"
                      width="300"
                      height="68"
                      alt="Scott Labz BBB Business Review"
                      loading="lazy"
                    >
                  </a>
                </li>

                <li style="display:flex;align-items:center;">
                  
                    <a href="https://business.mcleancochamber.org/active-member-directory/Details/scott-labz-llc-4951023"
                    target="_blank"
                    rel="noopener noreferrer"
                    style="
                      border-bottom:none;
                      display:flex;
                      align-items:center;
                    "
                    aria-label="McLean County Chamber of Commerce"
                    title="McLean County Chamber of Commerce"
                  >
                    <img
                      id="footer-chamber-img"
                      src="/images/Chamber-Member-Logo.webp?v=6843972781"
                      width="260"
                      height="260"
                      alt="McLean County Chamber of Commerce"
                      loading="lazy"
                      style="
                        display:block;
                        width:100%;
                        height:75px;
                      "
                    >
                  </a>
                </li>

              </ul>

            </div>

            <!-- SOLUTIONS -->

            <div style="flex:1;min-width:150px;">

              <h2 class="footer-group-title" style="font-size:.9rem;text-transform:uppercase;margin:0;">
                SOLUTIONS
              </h2>

              <ul
                style="
                  list-style:none;
                  padding:0;
                  font-size:.85rem;
                  line-height:1.2;
                ">

                <li>
                  <a href="/analytics-data">
                    Analytics &amp; Data
                  </a>
                </li>

                <li>
                  <a href="/measurement-audit">
                    Measurement Audit
                  </a>
                </li>

                <li>
                  <a href="/web-digital">
                    Web &amp; Digital
                  </a>
                </li>

                <li>
                  <a href="/conversion-optimization">
                    Optimization
                  </a>
                </li>

                <li>
                  <a href="/advertising-media-buying">
                    Campaigns
                  </a>
                </li>

                <li>
                  <a href="/industries">
                    Industries
                  </a>
                </li>

              </ul>
            </div>

            <!-- RESOURCES -->

            <div style="flex:1;min-width:150px;">

              <h2 class="footer-group-title" style="font-size:.9rem;text-transform:uppercase;margin:0;">
                RESOURCES
              </h2>

              <ul
                style="
                  list-style:none;
                  padding:0;
                  font-size:.85rem;
                  line-height:1.2;
                ">

                <li>
                  <a href="/case-studies">
                    Case Studies
                  </a>
                </li>

                <li>
                  <a href="/field-notes/">
                    Field Notes
                  </a>
                </li>

                <li>
                  <a href="/diagnostics/">
                    Diagnostics
                  </a>
                </li>

                <li>
                  <a href="/website-grant" class="footer-accent-link">
                    Website Grant
                  </a>
                </li>

                <li>
                  <a href="/free-websites-for-dog-shelters" class="footer-accent-link">
                    Shelter Websites
                  </a>
                </li>
              </ul>
            </div>

            <!-- SCOTT LABZ -->

            <div style="flex:1;min-width:150px;">

              <h2 class="footer-group-title" style="font-size:.9rem;text-transform:uppercase;margin:0;">
                COMPANY
              </h2>

              <ul
                style="
                  list-style:none;
                  padding:0;
                  font-size:.85rem;
                  line-height:1.2;
                ">

                <li>
                  <a href="/about">
                    About
                  </a>
                </li>

                <li>
                  <a href="/why-us">
                    Why Us
                  </a>
                </li>

                <li>
                  <a href="/find-us">
                    Credentials
                  </a>
                </li>

                <li>
                  <a href="/faq">
                    FAQ
                  </a>
                </li>

                <li>
                  <a href="/contact">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div class="copyright">

            <!-- The bottom strip: a grid of two rows (company and place;
                 then links and social icons), its thin dividers running
                 edge to edge and meeting the rule between the rows. Below 1100px
                 every section stacks, with thin rules between. -->
            <style>
              /* Accent links: Website Grant, Shelter Websites and the
                 Bloomington-Normal link, solid blue that darkens to navy on
                 hover (Scott, 2026-12-27; gradient text failed contrast). */
              scott-footer a.footer-accent-link {
                color: #2563eb;
                text-decoration: underline;
                text-underline-offset: 3px;
                transition: color 0.2s ease;
              }
              scott-footer a.footer-accent-link.is-plain {
                text-decoration: none;
              }
              scott-footer a.footer-accent-link:hover,
              scott-footer a.footer-accent-link:focus-visible {
                color: #1e3a5f;
              }
              /* No rule or shadow where the closing band meets the
                 footer: the band runs straight into it (Scott, 2026-12-24,
                 replacing the 3px white rule of 2026-12-16). */
              scott-footer > footer {
                position: relative;
              }
              /* No gap above the grid, so the first row's dividers run up
                 to the line above the strip (the top of .copyright). */
              scott-footer .copyright {
                padding-top: 0;
              }
              scott-footer .footer-bar {
                display: flex;
                flex-direction: column;
                align-items: stretch;
                width: fit-content;
                margin: 0 auto;
              }
              scott-footer .footer-bar-row {
                display: flex;
                align-items: center;
                justify-content: center;
              }
              scott-footer .footer-bar-row + .footer-bar-row {
                border-top: 1px solid rgba(160, 160, 160, 0.35);
              }
              /* Items fill their row's height, so the dividers run from
                 edge to edge and meet the line between the rows. */
              scott-footer .footer-bar-row {
                align-items: stretch;
              }
              scott-footer .footer-bar-item {
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0;
                padding: 0.9rem 1.25rem;
                border-left: 1px solid rgba(160, 160, 160, 0.35);
              }
              scott-footer .footer-bar-row + .footer-bar-row .footer-bar-item {
                flex: 1 1 0;
              }
              scott-footer .footer-bar-item:first-child {
                border-left: 0;
              }
              scott-footer .footer-bar-links {
                display: flex;
                align-items: center;
                gap: 0.75rem;
              }
              scott-footer .footer-bar-links span {
                width: 1px;
                height: 1em;
                background: rgba(160, 160, 160, 0.5);
              }
              @media (max-width: 1100px) {
                scott-footer .footer-bar {
                  width: 100%;
                  max-width: 36rem;
                }
                scott-footer .footer-bar-row {
                  flex-direction: column;
                  width: 100%;
                }
                scott-footer .footer-bar-row + .footer-bar-row {
                  margin-top: 0;
                  padding-top: 0;
                }
                scott-footer .footer-bar-item {
                  width: 100%;
                  padding: 0.75rem 0;
                  border-left: 0;
                  border-top: 1px solid rgba(160, 160, 160, 0.25);
                  text-align: center;
                }
                scott-footer .footer-bar-row:first-child .footer-bar-item:first-child {
                  border-top: 0;
                }
                scott-footer .footer-bar-row + .footer-bar-row .footer-bar-item:first-child {
                  border-top: 0;
                }
                scott-footer .footer-bar-links {
                  justify-content: center;
                }
              }
            </style>

            <div class="footer-bar">

            <div class="footer-bar-row">

            <p class="footer-bar-item">
              <span>&copy; <span id="footer-year"></span> Scott Labz, LLC. All rights reserved.</span>
            </p>

            <p class="footer-bar-item">
              <a href="/why-us" style="text-decoration: none; border-bottom: none;">Independent Analytics &amp; Digital Practice</a>
            </p>

            <p class="footer-bar-item">
              <a href="/markets/bloomington-normal-il" class="footer-accent-link is-plain">Bloomington-Normal, McLean County, Illinois, USA</a>
            </p>

            </div>

            <div class="footer-bar-row">

            <p class="footer-bar-item footer-bar-links">
              <a href="/security-trust" style="color: inherit; text-decoration: underline;">Security &amp; Trust</a>
              <span aria-hidden="true"></span>
              <a href="/legal" style="color: inherit; text-decoration: underline;">Legal &amp; Policies</a>
            </p>

            <div id="footer-social-groups" class="footer-bar-item">

              <ul class="icons" style="
                display:flex;
                align-items:center;
                justify-content:center;
                flex-wrap:wrap;
                gap:0.6rem;
                list-style:none;
                padding:0;
                margin:0;
              ">

                <li>
                  
                    <a href="https://github.com/scottlabz"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="icon brands style2 fa-github"
                      aria-label="GitHub"
                      title="GitHub"
                    >

                    <span class="label">
                      GitHub
                    </span>

                  </a>
                </li>

                <li>
                  
                    <a href="https://gitlab.com/scottlabz"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="icon brands style2 fa-gitlab"
                      aria-label="GitLab"
                      title="GitLab"
                    >

                    <span class="label">
                      GitLab
                    </span>

                  </a>
                </li>

                <li>
                  
                    <a href="https://www.linkedin.com/company/scottlabz"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="icon brands style2 fa-linkedin"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    >

                    <span class="label">
                      LinkedIn
                    </span>

                  </a>
                </li>

                <li>

                    <a href="https://share.google/t2HAQFr5JcJnzOxPN"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="icon brands style2 fa-google"
                    aria-label="Google"
                    title="Google"
                    >

                    <span class="label">
                      Google
                    </span>

                  </a>
                </li>

              </ul>

            </div>

            </div>

            </div>

          </div>
        </div>
      </footer>

      <button
        id="backToTop"
        aria-label="Back to top"
        style="
          display:none;
          position:fixed;
          bottom:24px;
          right:24px;
          z-index:99;
        ">
        ↑ Top
      </button>
    `;

    const yearSpan = this.querySelector("#footer-year");

    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
    }

    // Bold, no underline, and inverted (filled) colors for whichever
    // footer link matches the current page, mirroring the current-page
    // treatment in scott-nav - including subpages under a link's own
    // directory (e.g. /field-notes/ stays "on" for
    // /field-notes/some-post),
    // the same rule scott-nav uses. Links here use the extensionless
    // URLs Cloudflare serves, but a plain local server still shows
    // .html (and index.html) in window.location.pathname, so both are
    // stripped before comparing. See navigation.js's stripHtml() for
    // the same normalization in the primary nav.
    const normalize = (href) =>
      href
        .replace(/index\.html$/, "")
        .replace(/\.html$/, "")
        .replace(/\/$/, "") || "/";
    const currentPath = normalize(window.location.pathname);

    // Standalone pages that live outside their section's own directory
    // but should still light up that section's footer link, mirroring
    // scott-nav's alias list for the same pages.
    const ALIASES = {
      "/about": ["/founder", "/clients"],
    };

    this.querySelectorAll('a[href^="/"]').forEach((link) => {
      // The brand logo link isn't a wayfinding item - skip it so it
      // never picks up the current-page chip styling.
      if (link.closest(".logo-wrapper")) return;

      const itemPath = normalize(link.getAttribute("href"));
      const isCurrent =
        itemPath === currentPath ||
        currentPath.startsWith(itemPath + "/") ||
        (ALIASES[itemPath] || []).some(
          (alias) => normalize(alias) === currentPath
        );

      if (isCurrent) {
        link.style.fontWeight = "700";
        link.style.textDecoration = "none";
        link.style.color = "#1e3a5f";

        link.addEventListener("mouseenter", () => {
          link.style.color = "#000000";
        });
        link.addEventListener("mouseleave", () => {
          link.style.color = "#1e3a5f";
        });
      }
    });

    const topBtn = this.querySelector("#backToTop");

    if (topBtn) {
      let topBtnShown = null;
      window.addEventListener(
        "scroll",
        () => {
          const show = window.scrollY > 300;
          if (show === topBtnShown) return;
          topBtnShown = show;
          topBtn.style.display = show ? "block" : "none";
        },
        { passive: true }
      );

      topBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });
    }

    // Responsive footer sizing - independent of the back-to-top button
    const socialGroups = this.querySelector("#footer-social-groups");

    const mobileQuery = window.matchMedia("(max-width: 736px)");

    const applyResponsiveFooterStyles = () => {
      const isMobile = mobileQuery.matches;

      if (socialGroups) {
        socialGroups.style.flexDirection = isMobile ? "column" : "row";
        socialGroups.style.gap = isMobile ? "1.5rem" : "2.5rem";
      }
    };

    applyResponsiveFooterStyles();
    mobileQuery.addEventListener("change", applyResponsiveFooterStyles);
  }
}

customElements.define("scott-footer", ScottFooter);
