interface SkillChipProps {
  label: string;
}

export default function SkillChipLight({ label }: SkillChipProps) {
  return (
    <div className="bg-white border-2 border-[#282825] px-4 py-2 text-sm font-black uppercase text-[#282825] shadow-[3px_3px_0px_0px_#282825] hover:-translate-y-1 hover:shadow-[4px_5px_0px_0px_#282825] hover:bg-[#F7CB45] transition-all cursor-default relative group">
      {label}
    </div>
  );
}