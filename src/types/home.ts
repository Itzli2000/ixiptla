import type { CultureId } from '../utils/cultures';

export interface CultureInfo {
  id: CultureId;
  name: string;
  description: string;
  icon: string;
  slug: string;
  color: string;
  image: string;
  tags?: string[];
}

export interface CultureWithCount extends CultureInfo {
  artifactCount: number;
}
