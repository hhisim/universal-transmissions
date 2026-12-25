import ArchivePage from "../archive/page";
export { metadata } from "../archive/page";

// Only the public, parameter-free overview is shared. No record or search input.
export const dynamic = "error";
export default function Overview() {
  return <ArchivePage />;
}
