(function (global) {
  var K = global.SPStorage.KEYS;

  function list() {
    return global.SPStorage.readJson(K.FAVORITES, []);
  }

  function has(id) {
    return list().indexOf(id) !== -1;
  }

  function toggle(id) {
    var xs = list();
    var i = xs.indexOf(id);
    if (i === -1) xs.push(id);
    else xs.splice(i, 1);
    global.SPStorage.writeJson(K.FAVORITES, xs);
    return i === -1;
  }

  global.SPFavorites = {
    list: list,
    has: has,
    toggle: toggle,
  };
})(typeof window !== "undefined" ? window : this);
