import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'exams.sessions:list';

export type SessionCollection = ResponseData<operations, 'list_exams_sessions'>;
export type SessionExpandedCollection = ResponseDataValuesExpanded<operations, 'list_exams_sessions'>;

/** List Exams: Sessions */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_sessions'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<SessionCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_sessions'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<SessionExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_sessions'>): Promise<SessionCollection|SessionExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/exams/sessions', {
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
        `Error list of Session at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_exams_sessions'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as SessionCollection|SessionExpandedCollection;
}