import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'finance.purchase_request_workflow_gl_accounts:list';

export type PurchaseRequestWorkflowGLAccountCollection = ResponseData<operations, 'list_finance_purchase_request_workflow_gl_accounts'>;
export type PurchaseRequestWorkflowGLAccountExpandedCollection = ResponseDataValuesExpanded<operations, 'list_finance_purchase_request_workflow_gl_accounts'>;

/** List Finance: Purchase Request Workflow GL Accounts */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_purchase_request_workflow_gl_accounts'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<PurchaseRequestWorkflowGLAccountCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_purchase_request_workflow_gl_accounts'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<PurchaseRequestWorkflowGLAccountExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_purchase_request_workflow_gl_accounts'>): Promise<PurchaseRequestWorkflowGLAccountCollection|PurchaseRequestWorkflowGLAccountExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/finance/purchase_request_workflow_gl_accounts', {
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
        `Error list of PurchaseRequestWorkflowGLAccount at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_finance_purchase_request_workflow_gl_accounts'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as PurchaseRequestWorkflowGLAccountCollection|PurchaseRequestWorkflowGLAccountExpandedCollection;
}