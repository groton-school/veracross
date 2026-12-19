import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'finance.ap_disbursements:read';

export type APDisbursement = ResponseData<operations, 'read_finance_ap_disbursements'>;
export type APDisbursementExpanded = ResponseDataValuesExpanded<operations, 'read_finance_ap_disbursements'>;

/** Read Finance: AP Disbursements */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_disbursements'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<APDisbursement | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_disbursements'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<APDisbursementExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_ap_disbursements'>): Promise<APDisbursement|APDisbursementExpanded|undefined> {
  const { data: body, error } = await client().GET('/finance/ap_disbursements/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving APDisbursement',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_finance_ap_disbursements'>(data, value_lists);
}