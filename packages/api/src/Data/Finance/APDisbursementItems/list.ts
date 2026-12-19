import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'finance.ap_disbursement_items:list';

export type APDisbursementItemCollection = ResponseData<operations, 'list_finance_ap_disbursement_items'>;
export type APDisbursementItemExpandedCollection = ResponseDataValuesExpanded<operations, 'list_finance_ap_disbursement_items'>;

/** List Finance: AP Disbursement Items */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_ap_disbursement_items'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<APDisbursementItemCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_ap_disbursement_items'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<APDisbursementItemExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_finance_ap_disbursement_items'>): Promise<APDisbursementItemCollection|APDisbursementItemExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/finance/ap_disbursement_items', {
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
        `Error list of APDisbursementItem at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_finance_ap_disbursement_items'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as APDisbursementItemCollection|APDisbursementItemExpandedCollection;
}