import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'admission.relatives.relationships:read';

export type RelativeRelationship = ResponseData<operations, 'read_admission_relative_relationships'>;
export type RelativeRelationshipExpanded = ResponseDataValuesExpanded<operations, 'read_admission_relative_relationships'>;

/** Read Admission: Relative Relationships */
export async function read({ 
  relative_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_relative_relationships'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<RelativeRelationship | undefined>;
export async function read({ 
  relative_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_relative_relationships'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RelativeRelationshipExpanded | undefined>;
export async function read({ 
  relative_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_relative_relationships'>): Promise<RelativeRelationship|RelativeRelationshipExpanded|undefined> {
  const { data: body, error } = await client().GET('/admission/relatives/{relative_id}/relationships/{id}', {
    params: { path: { relative_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving RelativeRelationship',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admission_relative_relationships'>(data, value_lists);
}