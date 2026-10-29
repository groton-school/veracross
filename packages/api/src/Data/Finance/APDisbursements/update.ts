import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { RequestData } from '#types/RequestBody.js';

export type APDisbursementPatch = RequestData<operations, 'update_finance_ap_disbursements'>;

export const UPDATE_SCOPE = 'finance.ap_disbursements:update';

/** Update Finance: AP Disbursements */
export async function update({ 
  id, 
  data,
  ...rest
}: EndpointOptions<operations, 'update_finance_ap_disbursements'>): Promise<void> {
  const { error } = await client().PATCH('/finance/ap_disbursements/{id}', {
    params: { path: { id,  }, ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error updating APDisbursement',
      {
        component: UPDATE_SCOPE,
        cause: error
      }
    );
  }
}