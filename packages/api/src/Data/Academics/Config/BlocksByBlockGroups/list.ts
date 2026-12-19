import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'academics.config.blocks_by_block_groups:list';

export type BlocksByGroupCollection = ResponseData<operations, 'list_academics_blocks_by_group'>;
export type BlocksByGroupExpandedCollection = ResponseDataValuesExpanded<operations, 'list_academics_blocks_by_group'>;

/** List Academics: Blocks by Group */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_blocks_by_group'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<BlocksByGroupCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_blocks_by_group'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<BlocksByGroupExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_blocks_by_group'>): Promise<BlocksByGroupCollection|BlocksByGroupExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/academics/config/blocks_by_block_groups', {
      params: {
                header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of BlocksByGroup at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_academics_blocks_by_group'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as BlocksByGroupCollection|BlocksByGroupExpandedCollection;
}