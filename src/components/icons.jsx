const paths = {
  arrow: "M4 10h12M11 5l5 5-5 5",
  chevron: "M5 8l5 5 5-5",
  swap: "M6 3v13M6 3L3 6M6 3l3 3M14 17V4M14 17l-3-3M14 17l3-3",
  check: "M4 10.5l4 4 8-9",
  pause: "M7 4v12M13 4v12",
  play: "M6 4l10 6-10 6z",
  menu: "M3 6h14M3 14h14",
  close: "M4 4l12 12M16 4L4 16",
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
