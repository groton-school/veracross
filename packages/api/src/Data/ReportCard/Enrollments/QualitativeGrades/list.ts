import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'report_card.enrollments.qualitative_grades:list';

export type QualitativeGradeCollection = ResponseData<operations, 'list_report_cards_qualitative_grades'>;
export type QualitativeGradeExpandedCollection = ResponseDataValuesExpanded<operations, 'list_report_cards_qualitative_grades'>;

/** List Report Cards: Qualitative Grades */
export async function list({ 
  enrollment_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_qualitative_grades'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<QualitativeGradeCollection>;
export async function list({ 
  enrollment_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_qualitative_grades'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<QualitativeGradeExpandedCollection>;
export async function list({ 
  enrollment_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_qualitative_grades'>): Promise<QualitativeGradeCollection|QualitativeGradeExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/report_card/enrollments/{enrollment_id}/qualitative_grades', {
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
        `Error list of QualitativeGrade at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_report_cards_qualitative_grades'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as QualitativeGradeCollection|QualitativeGradeExpandedCollection;
}