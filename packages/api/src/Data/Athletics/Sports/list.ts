import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'athletics.sports:list';

export type SportCollection = ResponseData<operations, 'list_athletics_sports'>;
export type SportExpandedCollection = ResponseDataValuesExpanded<operations, 'list_athletics_sports'>;

/** List Athletics: Sports */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_athletics_sports'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<SportCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_athletics_sports'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<SportExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_athletics_sports'>): Promise<SportCollection|SportExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/athletics/sports', {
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
        `Error list of Sport at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_athletics_sports'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as SportCollection|SportExpandedCollection;
}