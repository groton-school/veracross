import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'finance.tax_types:read';

export type TaxType = ResponseData<operations, 'read_finance_tax_types'>;
export type TaxTypeExpanded = ResponseDataValuesExpanded<operations, 'read_finance_tax_types'>;

/** Read Finance: Tax Types */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_tax_types'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<TaxType | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_tax_types'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<TaxTypeExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_tax_types'>): Promise<TaxType|TaxTypeExpanded|undefined> {
  const { data: body, error } = await client().GET('/finance/tax_types/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving TaxType',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_finance_tax_types'>(data, value_lists);
}