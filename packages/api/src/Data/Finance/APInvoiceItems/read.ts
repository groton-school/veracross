import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'finance.ap_invoice_items:read';

export type APInvoiceItem = ResponseData<operations, 'read_finance_ap_invoice_items'>;
export type APInvoiceItemExpanded = ResponseDataValuesExpanded<operations, 'read_finance_ap_invoice_items'>;

/** Read Finance: AP Invoice Items */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_invoice_items'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<APInvoiceItem | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_invoice_items'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<APInvoiceItemExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_invoice_items'>): Promise<APInvoiceItem|APInvoiceItemExpanded|undefined> {
  const { data: body, error } = await client().GET('/finance/ap_invoice_items/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving APInvoiceItem',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_finance_ap_invoice_items'>(data, value_lists);
}