import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'report_card.enrollments:list';

export type EnrollmentCollection = ResponseData<operations, 'list_report_cards_enrollments'>;
export type EnrollmentExpandedCollection = ResponseDataValuesExpanded<operations, 'list_report_cards_enrollments'>;

/** List Report Cards: Enrollments */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_enrollments'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<EnrollmentCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_enrollments'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<EnrollmentExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_enrollments'>): Promise<EnrollmentCollection|EnrollmentExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/report_card/enrollments', {
      params: {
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
        `Error list of Enrollment at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_report_cards_enrollments'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as EnrollmentCollection|EnrollmentExpandedCollection;
}