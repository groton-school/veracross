import { client, defaults } from '#Files/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Files-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'files:ap_invoices.files:list';

export type APInvoiceFileCollection = ResponseData<operations, 'list_finance_ap_invoice_files'>;
export type APInvoiceFileExpandedCollection = ResponseDataValuesExpanded<operations, 'list_finance_ap_invoice_files'>;

/** List Finance: AP Invoice Files */
export async function list({ 
  invoice_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_ap_invoice_files'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<APInvoiceFileCollection>;
export async function list({ 
  invoice_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_ap_invoice_files'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<APInvoiceFileExpandedCollection>;
export async function list({ 
  invoice_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_ap_invoice_files'>): Promise<APInvoiceFileCollection|APInvoiceFileExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/ap_invoices/{invoice_id}/files', {
      params: {
        path : { invoice_id,  },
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
        `Error list of APInvoiceFile at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_finance_ap_invoice_files'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as APInvoiceFileCollection|APInvoiceFileExpandedCollection;
}