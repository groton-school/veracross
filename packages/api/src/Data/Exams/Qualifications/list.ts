import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'exams.qualifications:list';

export type QualificationCollection = ResponseData<operations, 'list_exams_qualifications'>;
export type QualificationExpandedCollection = ResponseDataValuesExpanded<operations, 'list_exams_qualifications'>;

/** List Exams: Qualifications */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_qualifications'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<QualificationCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_qualifications'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<QualificationExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_qualifications'>): Promise<QualificationCollection|QualificationExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/exams/qualifications', {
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
        `Error list of Qualification at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_exams_qualifications'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as QualificationCollection|QualificationExpandedCollection;
}