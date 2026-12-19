import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'finance.vendors:read';

export type Vendor = ResponseData<operations, 'read_finance_vendors'>;
export type VendorExpanded = ResponseDataValuesExpanded<operations, 'read_finance_vendors'>;

/** Read Finance: Vendors */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_vendors'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Vendor | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_vendors'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<VendorExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_vendors'>): Promise<Vendor|VendorExpanded|undefined> {
  const { data: body, error } = await client().GET('/finance/vendors/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Vendor',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_finance_vendors'>(data, value_lists);
}