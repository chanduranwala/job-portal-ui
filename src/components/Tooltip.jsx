import { useId } from "react";

export const Tooltip = ({ title, content, children }) => {
  const id = useId();

  return (
    <span className="group relative inline-block">
      <span aria-describedby={id} tabIndex={0} className="outline-none">
        {children}
      </span>
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-3 w-72 -translate-x-1/2 translate-y-1 rounded-xl border border-gray-700/50 bg-gray-800/95 p-4 text-left opacity-0 shadow-xl backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
      >
        <span className="mb-2 block h-0.5 w-10 rounded-full bg-gradient-to-r from-primary-400 to-purple-400"></span>
        {title && (
          <span className="mb-1 block text-sm font-bold text-white">
            {title}
          </span>
        )}
        <span className="block text-sm leading-relaxed text-gray-300">
          {content}
        </span>
        <span className="absolute left-1/2 top-full -mt-1 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-gray-700/50 bg-gray-800"></span>
      </span>
    </span>
  );
};
