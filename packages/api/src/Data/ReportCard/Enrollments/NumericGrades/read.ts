import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'report_card.enrollments.numeric_grades:read';

export type NumericGrade = ResponseData<operations, 'read_report_cards_numeric_grades'>;
export type NumericGradeExpanded = ResponseDataValuesExpanded<operations, 'read_report_cards_numeric_grades'>;

/** Read Report Cards: Numeric Grades */
export async function read({ 
  enrollment_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_numeric_grades'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<NumericGrade | undefined>;
export async function read({ 
  enrollment_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_numeric_grades'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<NumericGradeExpanded | undefined>;
export async function read({ 
  enrollment_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_numeric_grades'>): Promise<NumericGrade|NumericGradeExpanded|undefined> {
  const { data: body, error } = await client().GET('/report_card/enrollments/{enrollment_id}/numeric_grades/{id}', {
    params: { path: { enrollment_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving NumericGrade',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_report_cards_numeric_grades'>(data, value_lists);
}