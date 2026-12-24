import type * as ArkJsonTreeView from '@ark-ui/react/json-tree-view';

import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { JsonTreeViewVariants } from './json-tree-view.recipe';

export type JsonTreeViewRootProps = RecipeProps<
  ArkJsonTreeView.JsonTreeViewRootProps,
  JsonTreeViewVariants
>;
export type JsonTreeViewRootProviderProps = RecipeProps<
  ArkJsonTreeView.JsonTreeViewRootProviderProps,
  JsonTreeViewVariants
>;
export type JsonTreeViewTreeProps = StyledPrimitiveProps<ArkJsonTreeView.JsonTreeViewTreeProps>;
