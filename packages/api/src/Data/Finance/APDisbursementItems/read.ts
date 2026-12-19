import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'finance.ap_disbursement_items:read';

export type APDisbursementItem = ResponseData<operations, 'read_finance_ap_disbursement_items'>;
export type APDisbursementItemExpanded = ResponseDataValuesExpanded<operations, 'read_finance_ap_disbursement_items'>;

/** Read Finance: AP Disbursement Items */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_disbursement_items'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<APDisbursementItem | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_disbursement_items'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<APDisbursementItemExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_disbursement_items'>): Promise<APDisbursementItem|APDisbursementItemExpanded|undefined> {
  const { data: body, error } = await client().GET('/finance/ap_disbursement_items/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving APDisbursementItem',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_finance_ap_disbursement_items'>(data, value_lists);
}