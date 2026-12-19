import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'report_card.students.academic_classifications:read';

export type AcademicClassification = ResponseData<operations, 'read_report_cards_academic_classifications'>;
export type AcademicClassificationExpanded = ResponseDataValuesExpanded<operations, 'read_report_cards_academic_classifications'>;

/** Read Report Cards: Academic Classifications */
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_academic_classifications'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<AcademicClassification | undefined>;
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_academic_classifications'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<AcademicClassificationExpanded | undefined>;
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_academic_classifications'>): Promise<AcademicClassification|AcademicClassificationExpanded|undefined> {
  const { data: body, error } = await client().GET('/report_card/students/{person_id}/academic_classifications/{id}', {
    params: { path: { person_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving AcademicClassification',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_report_cards_academic_classifications'>(data, value_lists);
}