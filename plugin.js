function initPlugin() {
  acode.define("snippet-injector", {
    init() {
      acode.toast("Snippet Injector Plugin Loaded!");
    },
    destroy() {
      acode.toast("Snippet Injector Unloaded");
    }
  });
}
