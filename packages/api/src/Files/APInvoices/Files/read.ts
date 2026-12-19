import { client } from '#Files/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Files-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'files:ap_invoices.files:read';

export type APInvoiceFile = ResponseData<operations, 'read_finance_ap_invoice_files'>;
export type APInvoiceFileExpanded = ResponseDataValuesExpanded<operations, 'read_finance_ap_invoice_files'>;

/** Read Finance: AP Invoice Files */
export async function read({ 
  invoice_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_invoice_files'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<APInvoiceFile | undefined>;
export async function read({ 
  invoice_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_invoice_files'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<APInvoiceFileExpanded | undefined>;
export async function read({ 
  invoice_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_invoice_files'>): Promise<APInvoiceFile|APInvoiceFileExpanded|undefined> {
  const { data: body, error } = await client().GET('/ap_invoices/{invoice_id}/files/{id}', {
    params: { path: { invoice_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving APInvoiceFile',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_finance_ap_invoice_files'>(data, value_lists);
}