import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'finance.gl_accounts:list';

export type GLAccountCollection = ResponseData<operations, 'list_finance_gl_accounts'>;
export type GLAccountExpandedCollection = ResponseDataValuesExpanded<operations, 'list_finance_gl_accounts'>;

/** List Finance: GL Accounts */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_gl_accounts'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<GLAccountCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_gl_accounts'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<GLAccountExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_gl_accounts'>): Promise<GLAccountCollection|GLAccountExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/finance/gl_accounts/', {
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
        `Error list of GLAccount at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_finance_gl_accounts'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as GLAccountCollection|GLAccountExpandedCollection;
}