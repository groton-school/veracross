import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'finance.projects:list';

export type ProjectCollection = ResponseData<operations, 'list_finance_projects'>;
export type ProjectExpandedCollection = ResponseDataValuesExpanded<operations, 'list_finance_projects'>;

/** List Finance: Projects */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_projects'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ProjectCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_projects'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ProjectExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_projects'>): Promise<ProjectCollection|ProjectExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/finance/projects', {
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
        `Error list of Project at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_finance_projects'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ProjectCollection|ProjectExpandedCollection;
}