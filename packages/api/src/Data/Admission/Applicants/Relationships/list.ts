import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'admission.applicants.relationships:list';

export type ApplicantRelationshipCollection = ResponseData<operations, 'list_admission_applicant_relationships'>;
export type ApplicantRelationshipExpandedCollection = ResponseDataValuesExpanded<operations, 'list_admission_applicant_relationships'>;

/** List Admission: Applicant Relationships */
export async function list({ 
  applicant_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_applicant_relationships'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ApplicantRelationshipCollection>;
export async function list({ 
  applicant_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_applicant_relationships'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ApplicantRelationshipExpandedCollection>;
export async function list({ 
  applicant_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_applicant_relationships'>): Promise<ApplicantRelationshipCollection|ApplicantRelationshipExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/admission/applicants/{applicant_id}/relationships', {
      params: {
        path : { applicant_id,  },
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
        `Error list of ApplicantRelationship at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_admission_applicant_relationships'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ApplicantRelationshipCollection|ApplicantRelationshipExpandedCollection;
}