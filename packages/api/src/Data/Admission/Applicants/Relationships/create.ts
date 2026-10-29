import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'admission.applicants.relationships:create';

/** Create Admission: Applicant Relationships */
export async function create({ 
  applicant_id,
  data,
  ...rest
}: EndpointOptions<operations, 'create_admission_applicant_relationships'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/admission/applicants/{applicant_id}/relationships', {
    params: { path: { applicant_id, },...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating ApplicantRelationship',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}