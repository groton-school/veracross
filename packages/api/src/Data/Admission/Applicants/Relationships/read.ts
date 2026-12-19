import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'admission.applicants.relationships:read';

export type ApplicantRelationship = ResponseData<operations, 'read_admission_applicant_relationships'>;
export type ApplicantRelationshipExpanded = ResponseDataValuesExpanded<operations, 'read_admission_applicant_relationships'>;

/** Read Admission: Applicant Relationships */
export async function read({ 
  applicant_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_applicant_relationships'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ApplicantRelationship | undefined>;
export async function read({ 
  applicant_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_applicant_relationships'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ApplicantRelationshipExpanded | undefined>;
export async function read({ 
  applicant_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_applicant_relationships'>): Promise<ApplicantRelationship|ApplicantRelationshipExpanded|undefined> {
  const { data: body, error } = await client().GET('/admission/applicants/{applicant_id}/relationships/{id}', {
    params: { path: { applicant_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ApplicantRelationship',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admission_applicant_relationships'>(data, value_lists);
}