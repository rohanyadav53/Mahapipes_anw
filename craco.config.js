const path = require("path");
const { withVisualEdits } = require("@emergentbase/visual-edits/craco");

module.exports = withVisualEdits({
  webpack: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
