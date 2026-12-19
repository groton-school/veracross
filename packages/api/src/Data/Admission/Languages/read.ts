import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'admission.languages:read';

export type Language = ResponseData<operations, 'read_admission_languages'>;
export type LanguageExpanded = ResponseDataValuesExpanded<operations, 'read_admission_languages'>;

/** Read Admission: Languages */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_languages'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Language | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_languages'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<LanguageExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_languages'>): Promise<Language|LanguageExpanded|undefined> {
  const { data: body, error } = await client().GET('/admission/languages/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Language',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admission_languages'>(data, value_lists);
}