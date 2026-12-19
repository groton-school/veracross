import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'ancestral_affiliations:read';

export type ReadAncestralAffiliation = ResponseData<operations, 'read_ancestral_affiliations'>;
export type ReadAncestralAffiliationExpanded = ResponseDataValuesExpanded<operations, 'read_ancestral_affiliations'>;

/** Read Ancestral Affiliations */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_ancestral_affiliations'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadAncestralAffiliation | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_ancestral_affiliations'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadAncestralAffiliationExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_ancestral_affiliations'>): Promise<ReadAncestralAffiliation|ReadAncestralAffiliationExpanded|undefined> {
  const { data: body, error } = await client().GET('/ancestral_affiliations/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadAncestralAffiliation',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_ancestral_affiliations'>(data, value_lists);
}