const ShortcutPanel = ({ onClose }) => {
  const shortcutSections = [
    {
      title: "General",
      shortcuts: [
        { key: "?", description: "Help menu" },
        { key: "Ctrl + K", description: "Search & command menu" },
        { key: "Ctrl + /", description: "Keyboard shortcuts" },
        { key: "ESC", description: "Close current menu" },
      ],
    },
    {
      title: "Request",
      shortcuts: [
        { key: "Ctrl + ⏎", description: "Send Request" },
        { key: "Ctrl + S", description: "Save to Collections" },
        { key: "Ctrl + U", description: "Share Request" },
        { key: "Ctrl + I", description: "Reset Request" },
        { key: "Alt + ↓", description: "Select Next method" },
        { key: "Alt + ↑", description: "Select Previous method" },
        { key: "Alt + G", description: "Select GET method" },
        { key: "Alt + H", description: "Select HEAD method" },
        { key: "Alt + P", description: "Select POST method" },
        { key: "Alt + T", description: "Select PUT method" },
        { key: "Alt + X", description: "Select DELETE method" },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose}></div>

      {/* Panel */}
      <div className="relative w-[350px] h-full bg-[#111827] text-white overflow-y-auto shadow-xl">
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-600">
          <h2 className="text-lg font-bold">Shortcuts</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-lg">✕</button>
        </div>

        <div className="p-4">
          <input
            type="text"
            placeholder="Search"
            className="w-full p-2 mb-4 bg-gray-800 border border-gray-700 text-white text-sm rounded"
          />

          {shortcutSections.map((section, idx) => (
            <div key={idx} className="mb-4">
              <h3 className="text-sm text-gray-400 font-semibold mb-2">{section.title}</h3>
              <ul className="space-y-2">
                {section.shortcuts.map((s, i) => (
                  <li key={i} className="flex justify-between text-sm">
                    <span className="text-gray-300">{s.description}</span>
                    <span className="font-mono bg-gray-700 px-2 py-0.5 rounded">{s.key}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShortcutPanel;
