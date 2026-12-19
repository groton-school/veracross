import { client, defaults } from '#Files/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Files-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'files:applicant_file:list';

export type ApplicantFileCollection = ResponseData<operations, 'list_admissions_applicant_files'>;
export type ApplicantFileExpandedCollection = ResponseDataValuesExpanded<operations, 'list_admissions_applicant_files'>;

/** List Admissions: Applicant Files */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admissions_applicant_files'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ApplicantFileCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admissions_applicant_files'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ApplicantFileExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admissions_applicant_files'>): Promise<ApplicantFileCollection|ApplicantFileExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/applicant_file', {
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
        `Error list of ApplicantFile at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_admissions_applicant_files'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ApplicantFileCollection|ApplicantFileExpandedCollection;
}