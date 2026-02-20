cask "conclavis" do
  arch arm: "arm64", intel: "x64"

  version "PLACEHOLDER_VERSION"

  on_arm do
    sha256 "PLACEHOLDER_SHA256_ARM64"
  end
  on_intel do
    sha256 "PLACEHOLDER_SHA256_X64"
  end

  url "https://api.conclavis.app/dl/desktop/stable/darwin/#{arch}/#{version}/dmg"
  name "Conclavis"
  desc "Instant messaging and VoIP application"
  homepage "https://conclavis.app"

  livecheck do
    url "https://api.conclavis.app/dl/desktop/stable/darwin/arm64/latest"
    strategy :json do |json|
      json["version"]
    end
  end

  auto_updates true
  depends_on macos: ">= :catalina"

  app "Conclavis.app"

  zap trash: [
    "~/Library/Application Support/Conclavis",
    "~/Library/Caches/app.conclavis",
    "~/Library/Caches/app.conclavis.ShipIt",
    "~/Library/Preferences/app.conclavis.plist",
    "~/Library/Saved Application State/app.conclavis.savedState",
  ]
end
