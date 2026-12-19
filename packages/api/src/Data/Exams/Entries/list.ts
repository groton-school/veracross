import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'exams.entries:list';

export type EntryCollection = ResponseData<operations, 'list_exams_entries'>;
export type EntryExpandedCollection = ResponseDataValuesExpanded<operations, 'list_exams_entries'>;

/** List Exams: Entries */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_entries'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<EntryCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_entries'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<EntryExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_entries'>): Promise<EntryCollection|EntryExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/exams/entries', {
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
        `Error list of Entry at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_exams_entries'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as EntryCollection|EntryExpandedCollection;
}