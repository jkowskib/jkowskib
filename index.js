const PGP_KEY = `-----BEGIN PGP PUBLIC KEY BLOCK-----
mDMEawuCSRYJKwYBBAHaRw8BAQdAFN+gLmNgvWs7ap+7vUh4iflDPO7tczFxaE8o
/5nzDBS0JEJlbmphbWluIEphbmtvd3NraSA8YmVuQGprb3dza2kuY29tPoi1BBMW
CgBdFiEEb3j/c81FM+oFih4So7tvxmYV62AFAmsLgkkbFIAAAAAABAAObWFudTIs
Mi41KzEuMTIsMiwxAhsjBQkDw7gXBQsJCAcCAiICBhUKCQgLAgQWAgMBAh4HAheA
AAoJEKO7b8ZmFetgKEwBAOka/l5fPLo0B7+E1Tnx2LjFDXi5RtzWPJUJ1kYGaGBZ
AQDPSug8SHGCQ4YrKKLo3UYfxi3uh/eRDcU4fu+WKXFbALg4BGsLgkkSCisGAQQB
l1UBBQEBB0AjPAsl2IuB79Cj4Trs7Zjay+10MeLeALi+QDkyVH77FQMBCAeImgQY
FgoAQhYhBG94/3PNRTPqBYoeEqO7b8ZmFetgBQJrC4JJGxSAAAAAAAQADm1hbnUy
LDIuNSsxLjEyLDIsMQIbDAUJA8O4FwAKCRCju2/GZhXrYFuZAP9T/oCUmV/Z2TjI
TAKdEeGXp43iuO+FTiOxu9JPhGeEUAEAtneHFzpr+Nlf/bvBxY0uWEnuAuRhGyCS
NoHSeb9d+gE=
=6YH0
-----END PGP PUBLIC KEY BLOCK-----`

const PGP_KEY_BUTTON = document.getElementById("pgp-key-btn");
const PGP_STATUS_TEXT = document.getElementById("pgp-status-text");

PGP_KEY_BUTTON.addEventListener("click", async (event) => {
    PGP_STATUS_TEXT.classList.remove("error-text");
    PGP_STATUS_TEXT.classList.remove("success-text");

    try {
        await navigator.clipboard.writeText(PGP_KEY);

        PGP_STATUS_TEXT.classList.add("success-text");
        PGP_STATUS_TEXT.innerText = "Successfully copied key to clipboard";
    } catch (error) {
        console.log(`Failed to copy PGP key to clipboard: ${error}`);

        PGP_STATUS_TEXT.classList.add("error-text");
        PGP_STATUS_TEXT.innerText = "Failed to copy key to clipboard";
    }

    setTimeout(() => {
        PGP_STATUS_TEXT.innerText = "";
    }, 5000);
})