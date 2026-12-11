import { Camera as BoldCamera, Heart as BoldHeart } from "@moeinmnia/icon/bold";
import { Camera as BrokenCamera, Heart as BrokenHeart } from "@moeinmnia/icon/broken";
import { Camera as BulkCamera, Heart as BulkHeart } from "@moeinmnia/icon/bulk";
import { Camera as LinearCamera, Heart as LinearHeart } from "@moeinmnia/icon/linear";
import { Camera as OutlineCamera, Heart as OutlineHeart } from "@moeinmnia/icon/outline";
import { Camera as TwotoneCamera, Heart as TwotoneHeart } from "@moeinmnia/icon/twotone";
import type { IconComponent, IconStyle } from "@moeinmnia/icon";

/**
 * The two icons the docs use as specimens, in every style. Static named imports on purpose: they are what a
 * real app writes, and they let the bundler drop everything else. Usable from server and client components.
 */
export const specimens: Record<IconStyle, { Heart: IconComponent; Camera: IconComponent }> = {
  linear: { Heart: LinearHeart, Camera: LinearCamera },
  bold: { Heart: BoldHeart, Camera: BoldCamera },
  outline: { Heart: OutlineHeart, Camera: OutlineCamera },
  twotone: { Heart: TwotoneHeart, Camera: TwotoneCamera },
  bulk: { Heart: BulkHeart, Camera: BulkCamera },
  broken: { Heart: BrokenHeart, Camera: BrokenCamera },
};
