const hostname = window.location.hostname;

if (hostname) {
    document.getElementById("site-host").textContent = hostname;
    document.getElementById("host-line").hidden = false;
}
