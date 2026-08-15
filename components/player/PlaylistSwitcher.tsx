type Props = {
  playlists: { id: string; name: string }[];
  activeId: string;
  onSelect: (index: number) => void;
};

export default function PlaylistSwitcher({ playlists, activeId, onSelect }: Props) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/30 p-1 backdrop-blur-md">
      {playlists.map((playlist, index) => {
        const active = playlist.id === activeId;
        return (
          <button
            key={playlist.id}
            type="button"
            onClick={() => onSelect(index)}
            className={
              "rounded-full px-3 py-1 text-[11px] font-medium transition-colors " +
              (active ? "bg-accent text-black" : "text-white/60 hover:text-white/90")
            }
          >
            {playlist.name}
          </button>
        );
      })}
    </div>
  );
}
