import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'report_card.enrollments.qualitative_grades:read';

export type QualitativeGrade = ResponseData<operations, 'read_report_cards_qualitative_grades'>;

/** Read Report Cards: Qualitative Grades */
export async function read({ 
  enrollment_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_qualitative_grades'>): Promise<QualitativeGrade> {
  const {data,error} = await client().GET('/report_card/enrollments/{enrollment_id}/qualitative_grades/{id}', {
    params: { path: { enrollment_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving QualitativeGrade',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}