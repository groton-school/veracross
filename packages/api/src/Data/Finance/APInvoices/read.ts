import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'finance.ap_invoices:read';

export type APInvoice =
  | ResponseData<operations, 'read_finance_ap_invoices'>
  | ResponseDataValuesExpanded<operations, 'read_finance_ap_invoices'>;

/** Read Finance: AP Invoices */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_invoices'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_finance_ap_invoices'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_invoices'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_finance_ap_invoices'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_invoices'>): Promise<APInvoice | undefined> {
  const { data: body, error } = await client().GET('/finance/ap_invoices/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving APInvoice',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_finance_ap_invoices'>(data, value_lists);
}