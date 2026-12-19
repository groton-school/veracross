import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'events.athletics_opponents:list';

export type AthleticsOpponentCollection = ResponseData<operations, 'list_events_athletics_opponents'>;
export type AthleticsOpponentExpandedCollection = ResponseDataValuesExpanded<operations, 'list_events_athletics_opponents'>;

/** List Events: Athletics Opponents */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_events_athletics_opponents'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<AthleticsOpponentCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_events_athletics_opponents'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<AthleticsOpponentExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_events_athletics_opponents'>): Promise<AthleticsOpponentCollection|AthleticsOpponentExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/events/athletics_opponents', {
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
        `Error list of AthleticsOpponent at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_events_athletics_opponents'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as AthleticsOpponentCollection|AthleticsOpponentExpandedCollection;
}