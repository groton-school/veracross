import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'finance.purchase_request_workflows:read';

export type PurchaseRequestWorkflow =
  | ResponseData<operations, 'read_finance_purchase_request_workflow'>
  | ResponseDataValuesExpanded<operations, 'read_finance_purchase_request_workflow'>;

/** Read Finance: Purchase Request Workflow */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_purchase_request_workflow'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_finance_purchase_request_workflow'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_purchase_request_workflow'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_finance_purchase_request_workflow'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_purchase_request_workflow'>): Promise<PurchaseRequestWorkflow | undefined> {
  const { data: body, error } = await client().GET('/finance/purchase_request_workflows/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving PurchaseRequestWorkflow',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_finance_purchase_request_workflow'>(data, value_lists);
}