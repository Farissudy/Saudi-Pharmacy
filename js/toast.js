(function (global) {
  function ensureStack() {
    var el = document.getElementById("toast-stack");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast-stack";
      el.className = "toast-stack";
      document.body.appendChild(el);
    }
    return el;
  }

  function show(message, ms) {
    var stack = ensureStack();
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = message;
    stack.appendChild(t);
    setTimeout(function () {
      t.remove();
    }, ms || 4200);
  }

  global.SPToast = { show: show };
})(typeof window !== "undefined" ? window : this);
