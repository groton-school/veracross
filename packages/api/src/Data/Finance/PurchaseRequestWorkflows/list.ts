import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'finance.purchase_request_workflows:list';

export type PurchaseRequestWorkflowCollection = ResponseData<operations, 'list_finance_purchase_request_workflow'>;
export type PurchaseRequestWorkflowExpandedCollection = ResponseDataValuesExpanded<operations, 'list_finance_purchase_request_workflow'>;

/** List Finance: Purchase Request Workflow */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_purchase_request_workflow'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<PurchaseRequestWorkflowCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_purchase_request_workflow'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<PurchaseRequestWorkflowExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_purchase_request_workflow'>): Promise<PurchaseRequestWorkflowCollection|PurchaseRequestWorkflowExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/finance/purchase_request_workflows', {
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
        `Error list of PurchaseRequestWorkflow at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_finance_purchase_request_workflow'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as PurchaseRequestWorkflowCollection|PurchaseRequestWorkflowExpandedCollection;
}