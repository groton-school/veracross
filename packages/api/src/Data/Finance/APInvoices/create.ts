import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'finance.ap_invoices:create';

/** Create Finance: AP Invoices */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_finance_ap_invoices'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/finance/ap_invoices', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating APInvoice',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}