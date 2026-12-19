import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'report_card.enrollments.numeric_grades:list';

export type NumericGradeCollection = ResponseData<operations, 'list_report_cards_numeric_grades'>;
export type NumericGradeExpandedCollection = ResponseDataValuesExpanded<operations, 'list_report_cards_numeric_grades'>;

/** List Report Cards: Numeric Grades */
export async function list({ 
  enrollment_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_numeric_grades'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<NumericGradeCollection>;
export async function list({ 
  enrollment_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_numeric_grades'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<NumericGradeExpandedCollection>;
export async function list({ 
  enrollment_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_numeric_grades'>): Promise<NumericGradeCollection|NumericGradeExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/report_card/enrollments/{enrollment_id}/numeric_grades', {
      params: {
        path : { enrollment_id,  },
        header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of NumericGrade at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_report_cards_numeric_grades'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as NumericGradeCollection|NumericGradeExpandedCollection;
}