import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'person_reference_number:read';

export type ReadPersonReferenceNumber = ResponseData<operations, 'read_person_reference_number'>;
export type ReadPersonReferenceNumberExpanded = ResponseDataValuesExpanded<operations, 'read_person_reference_number'>;

/** Read Person Reference Number */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_reference_number'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadPersonReferenceNumber | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_reference_number'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadPersonReferenceNumberExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_reference_number'>): Promise<ReadPersonReferenceNumber|ReadPersonReferenceNumberExpanded|undefined> {
  const { data: body, error } = await client().GET('/person_reference_number/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadPersonReferenceNumber',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_person_reference_number'>(data, value_lists);
}