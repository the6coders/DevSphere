import { FiEdit3 } from "react-icons/fi";
import DraftCard from "./DraftCard";
import EmptyState from "./EmptyState";

const DraftList = ({ drafts = [] }) => {
  if (drafts.length === 0) {
    return (
      <EmptyState
        icon={FiEdit3}
        title="No drafts saved"
        description="Your unfinished articles will appear here. Start writing and save as a draft to continue later."
      />
    );
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-6" role="list" aria-label="Draft posts">
      {drafts.map((draft) => (
        <div key={draft.id} role="listitem">
          <DraftCard draft={draft} />
        </div>
      ))}
    </div>
  );
};

export default DraftList;
