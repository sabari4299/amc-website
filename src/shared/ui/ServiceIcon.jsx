import {
  ChatBubbleLeftRightIcon,
  CursorArrowRaysIcon,
  LightBulbIcon,
  MagnifyingGlassIcon,
  MegaphoneIcon,
  PencilSquareIcon,
  PrinterIcon,
  TagIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";

// Heroicons used for services. To change an icon, pick a new one at heroicons.com,
// import it here and use its name as `icon` in src/shared/data/services.js.
const icons = {
  ChatBubbleLeftRightIcon,
  CursorArrowRaysIcon,
  LightBulbIcon,
  MagnifyingGlassIcon,
  MegaphoneIcon,
  PencilSquareIcon,
  PrinterIcon,
  TagIcon,
  VideoCameraIcon,
};

export default function ServiceIcon({ name, className = "h-11 w-11" }) {
  const Icon = icons[name];
  return Icon ? <Icon className={className} strokeWidth={1.3} aria-hidden="true" /> : null;
}
